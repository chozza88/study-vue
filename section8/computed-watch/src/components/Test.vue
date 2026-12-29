<script>
export default{
  data(){
    return{
      orders:[
        {id: 1, product: "Notebook", price: 1000},
        {id: 2, product: "Mouse", price: 200},
        {id: 3, product: "Keyboard", price: 300},
      ],
    };
  },
  computed: {
    changeKR(){
      return this.orders.map(item=>({
        ...item,
        price: item.price.toLocaleString('ko-KR')
      }));
    },
  },
};
</script>


<template>
  <h1>주문 목록</h1>
  <table border="1">
    <tr>
      <th>아이디</th>
      <th>상품</th>
      <th>금액</th>
    </tr>
    <tr v-for="item in changeKR" :key="item.id">
      <td>{{ item.id }}</td>
      <td>{{ item.product }}</td>
      <td>{{ item.price }}</td>
    </tr>
  </table>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ccc;
  padding: 10px;
  text-align: center;
}

th {
  background-color: #f0f0f0;
}
</style>