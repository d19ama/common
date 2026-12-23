<script setup lang="ts">
import {
  CommonAccordion,
  CommonAccordionItem,
} from '@/modules';
</script>

<template>
  <CommonAccordion multiple>
    <CommonAccordionItem
      name="multiple-one"
      header-text="Пункт 1"
      body-text="Содержимое первого пункта"
      active
    />
    <CommonAccordionItem
      name="multiple-two"
      header-text="Пункт 2"
      body-text="Содержимое второго пункта"
      active
    />
    <CommonAccordionItem
      name="multiple-three"
      header-text="Пункт 3"
      body-text="Содержимое третьего пункта"
    />
    <CommonAccordionItem
      name="multiple-disabled"
      header-text="Недоступный пункт"
      body-text="Этот пункт нельзя открыть"
      disabled
    />
  </CommonAccordion>
</template>
