<script setup lang="ts">
import {
  CommonAccordion,
  CommonAccordionItem,
} from '@/modules';
</script>

<template>
  <CommonAccordion>
    <CommonAccordionItem
      name="one"
      header-text="Пункт 1"
      body-text="Содержимое первого пункта"
    />
    <CommonAccordionItem
      name="two"
      header-text="Пункт 2"
      body-text="Содержимое второго пункта"
    />
    <CommonAccordionItem
      name="three"
      header-text="Пункт 3"
      body-text="Содержимое третьего пункта"
    />
  </CommonAccordion>
</template>
