import {
  collection, doc, getFirestore, onSnapshot, runTransaction
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const chunkSize = 200000;
const maxChunks = 40;
const documentId = key => encodeURIComponent(key);

function split(text) {
  if (text === null) return [];
  const result = [];
  for (let offset = 0; offset < text.length; offset += chunkSize) {
    // The limit is in UTF-16 units. Keep surrogate pairs together, and leave
    // enough room below the Firestore byte limit even for non-ASCII saves.
    let end = Math.min(offset + chunkSize, text.length);
    const unit = text.charCodeAt(end - 1);
    if (end < text.length && unit >= 0xd800 && unit <= 0xdbff) end--;
    result.push(text.slice(offset, end));
    offset = end - chunkSize;
  }
  if (result.length > maxChunks) throw new Error('goldy/save-too-large');
  return result;
}

export function learningCloud(app, uid) {
  const db = getFirestore(app);
  const saves = collection(db, 'goldyLearningV1', uid, 'saves');
  const head = key => doc(saves, documentId(key));
  const part = (ref, index) => doc(ref, 'parts', String(index));

  async function read(tx, ref) {
    const current = (await tx.get(ref)).data();
    if (!current) return {revision: 0, value: null, chunks: 0, receipts: {}};
    if (!current.chunks) return {...current, value: current.value};
    const parts = await Promise.all(Array.from({length: current.chunks}, (_, index) => tx.get(part(ref, index))));
    if (parts.some(entry => typeof entry.data()?.text !== 'string')) throw new Error('goldy/incomplete-save');
    return {...current, value: parts.map(entry => entry.data().text).join('')};
  }

  return {
    listen(onSaved, onError) {
      return onSnapshot(saves, {includeMetadataChanges: true}, snapshot => {
        if (snapshot.metadata.fromCache) return;
        const entries = snapshot.docs.map(entry => entry.data());
        onSaved(entries);
      }, onError);
    },
    load(key) {
      return runTransaction(db, tx => read(tx, head(key)));
    },
    update(key, device, flight, mergeSave, authorized) {
      return runTransaction(db, async tx => {
        if (!authorized()) throw new Error('goldy/account-changed');
        const ref = head(key);
        const current = await read(tx, ref);
        if (!authorized()) throw new Error('goldy/account-changed');
        if (current.receipts?.[device] === flight.id) return current;
        const value = mergeSave(key, flight.base, flight.value, current.value, flight.importing);
        const chunks = split(value);
        const revision = current.revision + 1;
        const receipts = {...current.receipts, [device]: flight.id};
        const count = chunks.length > 1 ? chunks.length : 0;
        const entry = {key, revision, receipts, chunks: count, value: count ? null : value};
        tx.set(ref, entry);
        if (count) chunks.forEach((chunk, index) => tx.set(part(ref, index), {text: chunk}));
        for (let index = count; index < current.chunks; index++) tx.delete(part(ref, index));
        return {...entry, value};
      });
    }
  };
}
