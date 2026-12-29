<script>
export default {
  data(){
    return {
      author: [
        {
          name: "John",
          books: ["HTML Level Up!", "CSS Level Up"],
        },
        {
          name: "Kim",
          books: ["VueJS Master"],
        },
        {
          name: "Han",
          books: ["React RoadMap"],
        },
      ],
    };
  },
  
};
</script>

<template>
  <h1>출판 목록</h1>
  <table border="1">
    <thead>
      <tr>
        <th>작가명</th>
        <th>출판책</th>
        <th>합계</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in author" :key="index">
        <td>{{ author[index].name }}</td>
        <td>{{ item.books.join(", ") }}</td>
        <td>{{ item.books.length }}권</td>
      </tr>
    </tbody>
  </table>
</template>

<style>

</style>