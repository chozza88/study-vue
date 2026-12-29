<script>
export default{
  data(){
    return{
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
  computed:{
    tableData(){
      return this.author.map(item=>{
        return {
          name: item.name,
          books: item.books.join(","),
          count: item.books.length,
        }
      })
    }
  }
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
      <tr v-for="(item, index) in tableData" :key="index">
        <td>{{ item.name }}</td>
        <td>{{ item.books }}</td>
        <td>{{ item.count }}권</td>
      </tr>
    </tbody>
  </table>
</template>

<style></style>