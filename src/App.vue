<template>
  <div>
    <Beverage :isIced="currentTemp === 'Cold'" />

    <ul>
      <li>
        <template v-for="temp in temps" :key="temp">
          <label>
            <input type="radio" :value="temp" v-model="currentTemp" />
            {{ temp }}
          </label>
        </template>
      </li>
      <li>
        <template v-for="base in bases" :key="base.id">
          <label>
            <input type="radio" :value="base" v-model="currentBase" />
            {{ base.name }}
          </label>
        </template>
      </li>
      <li>
        <template v-for="syrup in syrups" :key="syrup.id">
          <label>
            <input type="radio" :value="syrup" v-model="currentSyrup" />
            {{ syrup.name }}
          </label>
        </template>
      </li>
      <li>
        <template v-for="creamer in creamers" :key="creamer.id">
          <label>
            <input type="radio" :value="creamer" v-model="currentCreamer" />
            {{ creamer.name }}
          </label>
        </template>
      </li>
      <br></br>
      <li>
        <label>
          <input type="text" v-model="store.recipeName" />
        </label>
        <button @click="store.makeBeverage">Make Beverage</button>
      </li>
      <br></br>
    </ul>

    <div id="beverage-container">
      <template v-for="recipe in store.savedRecipes" :key="recipe.id">
        <label>
          <input 
            type="radio" 
            name="savedBeverage" 
            @change="store.showBeverage(recipe)" 
          />
          {{ recipe.name }}
        </label>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import Beverage from "./components/Beverage.vue";
import { 
  useBeverageStore, 
  temps, currentTemp, 
  bases, currentBase, 
  syrups, currentSyrup, 
  creamers, currentCreamer 
} from "./stores/beverage";

const store = useBeverageStore();
</script>

<style lang="scss">
body, html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
  color: white;
}

ul {
  list-style: none;
}

</style>