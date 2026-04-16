import { ref } from "vue";
import { defineStore } from 'pinia';

import tempsData from '../data/tempretures.json';
import basesData from '../data/bases.json';
import creamersData from '../data/creamers.json';
import syrupsData from '../data/syrups.json';

export const temps = ref(tempsData as string[]);
export const bases = ref(basesData as any[]);
export const creamers = ref(creamersData as any[]);
export const syrups = ref(syrupsData as any[]);

export const currentTemp = ref(temps.value[0]);
export const currentBase = ref(bases.value[0]);
export const currentCreamer = ref(creamers.value[0]);
export const currentSyrup = ref(syrups.value[0]);

export const useBeverageStore = defineStore('beverage', () => {
  const recipeName = ref("");
  const savedRecipes = ref<any[]>([]);

  function makeBeverage() {
    savedRecipes.value.push({
      name: recipeName.value || "New Beverage",
      temp: currentTemp.value,
      base: { ...currentBase.value },
      creamer: { ...currentCreamer.value },
      syrup: { ...currentSyrup.value },
      id: Date.now()
    });
    recipeName.value = ""; 
  }

  function showBeverage(recipe: any) {
    currentTemp.value = recipe.temp;
    currentBase.value = recipe.base;
    currentCreamer.value = recipe.creamer;
    currentSyrup.value = recipe.syrup;
  }

  return { 
    temps, bases, creamers, syrups, 
    currentTemp, currentBase, currentCreamer, currentSyrup,
    recipeName, savedRecipes, makeBeverage, showBeverage 
  };
});