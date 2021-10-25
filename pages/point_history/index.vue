<template>
  <section class="p-pointHistory c-mypage l-container--middle">
    <div class="c-mypage__inner">
      <h1 class="c-mypage__heading">ポイント履歴</h1>
      <ul class="p-pointHistory__list">
        <li class="p-pointHistory__item">
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">購入</div>
            <div class="p-pointHistory__label -success">成功</div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">2021/05/05</time>
          <div class="p-pointHistory__point">000,000,000 pt</div>
        </li>
        <li class="p-pointHistory__item">
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">購入</div>
            <div class="p-pointHistory__label -success">成功</div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">2021/05/05</time>
          <div class="p-pointHistory__point">000,000,000 pt</div>
        </li>
        <li class="p-pointHistory__item">
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">購入</div>
            <div class="p-pointHistory__label -success">成功</div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">2021/05/05</time>
          <div class="p-pointHistory__point">000,000,000 pt</div>
        </li>
        <li class="p-pointHistory__item">
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">購入</div>
            <div class="p-pointHistory__label -success">成功</div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">2021/05/05</time>
          <div class="p-pointHistory__point">000,000,000 pt</div>
        </li>
        <li class="p-pointHistory__item">
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">購入</div>
            <div class="p-pointHistory__label -success">成功</div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">2021/05/05</time>
          <div class="p-pointHistory__point">000,000,000 pt</div>
        </li>
        <li class="p-pointHistory__item">
          <div class="p-pointHistory__label__outer">
            <div class="p-pointHistory__label -purchase">購入</div>
            <div class="p-pointHistory__label -success">成功</div>
          </div>
          <time class="p-pointHistory__date" datetime="2021-05-05">2021/05/05</time>
          <div class="p-pointHistory__point">000,000,000 pt</div>
        </li>
      </ul>
      <div class="c-pager">
        <div class="c-pager__item c-pager__control -prev">
          <a class="c-pager__link" href="../DUMMY" aria-label="Page Previous"></a>
        </div>
        <div class="c-pager__item">
          <a class="c-pager__link" href="../DUMMY">1</a>
        </div>
        <div class="c-pager__item">
          <a class="c-pager__link is-current" href="../DUMMY">2</a>
        </div>
        <div class="c-pager__item">
          <a class="c-pager__link" href="../DUMMY">3</a>
        </div>
        <div class="c-pager__item">
          <a class="c-pager__link" href="../DUMMY">4</a>
        </div>
        <div class="c-pager__item">
          <a class="c-pager__link" href="../DUMMY">5</a>
        </div>
        <div class="c-pager__item c-pager__control -next">
          <a class="c-pager__link" href="../DUMMY" aria-label="Page Next"></a>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'PointHistory'
})
</script>
