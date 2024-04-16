import { getStore, putStore } from './store';

export async function getSlideDeatil (id) {
  const store = await getStore();
  return store[id];
}

export async function deleteSlide (id) {
  const store = await getStore();
  delete store[id];
  return await putStore(store);
}

export async function changeSlideTitle (id, title) {
  const store = await getStore();
  store[id].title = title;
  return await putStore(store);
}

export async function setSlideContent (id, content) {
  const store = await getStore();
  store[id].content = content;
  return await putStore(store);
}

export async function addNewPage (id, content) {
  const store = await getStore();
  store[id].content.push(content);
  return await putStore(store);
}

export async function deletePage (id, index) {
  const store = await getStore();
  store[id].content.splice(index, 1);
  store[id].content.forEach((element, idx) => {
    element.id = idx;
  });
  return await putStore(store);
}
