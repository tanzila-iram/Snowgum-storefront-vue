<template>
    <div class="pro-card">
      <a href="#">
        <div class="pro-img">
          <img src="https://snowgum.com.au/spree/products/2966/small/MALIA_Rose_P01.png?1653456517" />
        </div>
        <div class="pro-name">
          <h5>SNOWGUM Hurley Short Sleeve Shirt Womens</h5>
        </div>
        <div class="pro-price">
          <p class="sale-price">SALE $79.95</p>
          <p class="normal-price">RRP $99.95</p>
          <p class="club-price">Club Price $69.95</p>
        </div>
      </a>
    </div>
</template>
<script>
export default {
    name:"ProductCard"
}
</script>
<style lang="scss" scoped>
  .pro-card {
    width: 15.5rem;
    display: inline-block;
    font-family: var(--font-family--secondary);
    a{
      width: 100%;
      display: inline-block;
    }
    .pro-img {
      width: 100%;
      display: inline-block;
      border: 1px solid #E3E3E3;
      padding: 6px;
      text-align: center;
      img {
        min-height: 150px;
      }
    }
    .pro-name {
      width: 100%;
      display: inline-block;
      h5 {
        font-weight: 700;
        font-size: 16px;
        line-height: normal;
        color: #3F3F3F;
        margin: 4px 0 10px;
      }
    }
    .pro-price {
      width: 100%;
      display: inline-block;
      p {
        margin: 0 0 4px;
        color: #7D7D7D;
        font-size: 16px;
      }
      .sale-price{
        color: #215D90;
        font-weight: 700;
        text-transform: uppercase;
      }
      .club-price{
        color: #F0632B;
        font-weight: 700;
        margin-top: 4px;
      }
    }
  }
</style>