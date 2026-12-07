<script setup lang="ts">
// Shared OG image for every /apps/recurred page.
</script>
<template>
  <div
    class="w-full h-full flex"
    style="
      position: relative;
      overflow: hidden;
      background: #07060f;
      color: #f4f3fa;
      font-family: 'Geist', sans-serif;
    "
  >
    <div
      style="
        position: absolute;
        left: -260px;
        top: -300px;
        width: 900px;
        height: 900px;
        background-image: radial-gradient(
          circle at center,
          rgba(100, 85, 224, 0.3) 0%,
          rgba(100, 85, 224, 0) 62%
        );
      "
    ></div>
    <div
      style="
        position: absolute;
        left: 560px;
        top: -160px;
        width: 1000px;
        height: 1000px;
        background-image: radial-gradient(
          circle at center,
          rgba(100, 85, 224, 0.34) 0%,
          rgba(100, 85, 224, 0) 62%
        );
      "
    ></div>
    <img
      src="/img/recurred/l10n/en/duo-open.webp"
      style="position: absolute; left: 606px; top: 175px; width: 466px; height: 346px"
    />
    <img
      src="/img/recurred/l10n/en/iphone-analytics-calendar.webp"
      style="position: absolute; left: 972px; top: 105px; width: 200px; height: 416px"
    />
    <div
      class="flex flex-col h-full"
      style="width: 620px; padding: 62px 0 58px 72px; position: relative"
    >
      <div class="flex items-center">
        <img
          src="/img/recurred/apple-touch-icon.png"
          style="width: 64px; height: 64px; border-radius: 15px"
        />
        <div style="font-size: 38px; font-weight: 700; letter-spacing: -0.02em; margin-left: 18px">
          Recurred
        </div>
      </div>
      <div class="flex flex-1 flex-col justify-center">
        <div
          style="
            font-size: 44px;
            font-weight: 700;
            line-height: 1.06;
            letter-spacing: -0.035em;
            display: flex;
            flex-direction: column;
          "
        >
          <div>Know every renewal</div>
          <div style="color: #8b7cff">before it charges you.</div>
        </div>
        <div style="font-size: 24px; color: rgba(232, 230, 248, 0.66); margin-top: 20px">
          Subscription tracker for iPhone, iPad &amp; Mac
        </div>
      </div>
      <img src="/img/recurred/appstore-badge.svg" style="width: 168px; height: 56px" />
    </div>
  </div>
</template>
