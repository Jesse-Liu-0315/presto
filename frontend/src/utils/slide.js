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

export async function addNewTextBox (id, currentSlide, text, width, height, fontSize, color) {
  const store = await getStore();
  store[id].content[currentSlide].content.push({
    id: store[id].content[currentSlide].content.length,
    type: 'text',
    content: text,
    style: {
      width,
      height,
      fontSize,
      color,
      x: 0,
      y: 0
    }
  });
  return await putStore(store);
}

export async function addNewImgBox (id, currentSlide, url, width, height, description) {
  const store = await getStore();
  store[id].content[currentSlide].content.push({
    id: store[id].content[currentSlide].content.length,
    type: 'image',
    content: url,
    style: {
      width,
      height,
      x: 0,
      y: 0
    },
    description
  });
  return await putStore(store);
}

export async function addNewVideoBox (id, currentSlide, url, width, height, autoPlay) {
  const store = await getStore();
  store[id].content[currentSlide].content.push({
    id: store[id].content[currentSlide].content.length,
    type: 'video',
    content: url,
    style: {
      width,
      height,
      x: 0,
      y: 0
    },
    autoPlay
  });
  return await putStore(store);
}

export async function deleteBox (id, currentSlide, index) {
  const store = await getStore();
  store[id].content[currentSlide].content.splice(index, 1);
  store[id].content[currentSlide].content.forEach((element, idx) => {
    element.id = idx;
  })
  return await putStore(store);
}

export async function moveBox (id, currentSlide, index, x, y) {
  const store = await getStore();
  store[id].content[currentSlide].content[index].style.x = x;
  store[id].content[currentSlide].content[index].style.y = y;
  return await putStore(store);
}

export async function editDetail (id, currentSlide, index) {
  const store = await getStore();
  const result = store[id].content[currentSlide].content[index];
  return result;
}
