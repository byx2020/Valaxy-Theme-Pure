<template>
  <div class="pure-steps">
    <slot />
  </div>
</template>

<style scoped>
.pure-steps {
  margin: 1.25rem 0;
}

.pure-steps > :deep(ol) {
  --pure-steps-bullet-size: 1.75rem;
  --pure-steps-bullet-margin: 0.375rem;

  margin: 0;
  padding-inline-start: 0;
  list-style: none;
  counter-reset: pure-steps var(--pure-steps-start, 0);
}

.pure-steps > :deep(ol) > li {
  position: relative;
  min-height: calc(var(--pure-steps-bullet-size) + var(--pure-steps-bullet-margin));
  margin: 0.5rem 0;
  padding: 0 0 1px calc(var(--pure-steps-bullet-size) + 1rem);
  list-style: none;
  counter-increment: pure-steps;
}

.pure-steps > :deep(ol) > li + li {
  margin-top: 0;
}

.pure-steps > :deep(ol) > li::before {
  position: absolute;
  top: 0;
  inset-inline-start: 0;
  width: var(--pure-steps-bullet-size);
  height: var(--pure-steps-bullet-size);
  border-radius: 99rem;
  background-color: hsl(var(--pure-primary-foreground));
  box-shadow: inset 0 0 0 1px hsl(var(--pure-border));
  color: hsl(var(--pure-foreground));
  content: counter(pure-steps);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: var(--pure-steps-bullet-size);
  text-align: center;
}

.pure-steps > :deep(ol) > li::after {
  position: absolute;
  top: calc(var(--pure-steps-bullet-size) + var(--pure-steps-bullet-margin));
  bottom: var(--pure-steps-bullet-margin);
  inset-inline-start: calc((var(--pure-steps-bullet-size) - 1px) / 2);
  width: 1px;
  background-color: hsl(var(--pure-border));
  content: '';
}

.pure-steps > :deep(ol) > li:last-child::after {
  content: none;
}

.pure-steps > :deep(ol) > li > :first-child {
  margin-top: 0;
  color: hsl(var(--pure-foreground));
}

.pure-steps > :deep(ol) > li p {
  margin: 0;
  line-height: 1.75rem;
}

.pure-steps > :deep(ol) > li p + p {
  margin-top: 0.5rem;
}
</style>
