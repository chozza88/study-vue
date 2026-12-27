<script>
// v-for
// 배열, 객체 등의 데이터를 순회하면서 HTML 요소나 컴포넌트를 
// 반복 렌더링하는 디렉티브.
// key를 통해 반복 렌더링되는 각 항목의 고유성을 식별한다.
export default {
  data() {
    return {
      arr: ["apple", "banana", "orange"],
      arrInObj: [
        { id: 1, name: "John"},
        { id: 2, name: "Mike"},
      ],
    };
  },
};
</script>

<template>
  <ul>
    <li v-for="item in arrInObj" :key="item.id">
      {{ item.id }} - {{ item.name }}
    </li>
  </ul>
</template>
