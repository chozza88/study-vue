<script>
export default{
  data(){
    return {
      orders:[
        {id: 1, product: "Notbook", price: 1000 },
        {id: 2, product: "Mouse", price: 200 },
        {id: 3, product: "Keyboard", price: 300 },
      ],
    };
  },
  computed:{
    totalPrice(){
      return this.orders.reduce((total, order) => total + order.price, 0);
    },
  },
  methods:{
    formatPrice(price){
      return price.toLocaleString('en-US');
    },
  },
};
</script>

<template>
  <h1>주문 목록</h1>
  <table border="1">
    <thead>
      <th>번호</th>
      <th>상품명</th>
      <th>가격</th>
    </thead>
    <tbody>
      <tr v-for="item in orders" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.product }}</td>
        <td>{{ formatPrice(item.price) }}</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="3">총 합: {{ formatPrice(totalPrice) }}</td>
      </tr>
    </tfoot>
  </table>
</template>