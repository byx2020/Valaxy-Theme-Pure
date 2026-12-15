<template>
  <div class="pure-app">
    <div class="pure-container">
      <PureHeader />
      <div class="pure-main">
        <slot>
          <RouterView />
        </slot>
      </div>
      <PureFooter />
    </div>
    <PureHelper />
  </div>
</template>
