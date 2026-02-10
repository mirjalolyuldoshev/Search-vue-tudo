<template>
  <div :class="isDark ? 'bg-[#252525] text-white min-h-screen' : 'bg-white text-black min-h-screen'">
    <h1 class="text-center text-3xl mt-40 font-bold">FOCUS ON</h1>

    <section class="max-w-lg mx-auto mt-[60px] flex items-start space-x-2">
      <div class="relative flex-1">
        <section class="max-w-lg mx-auto mt-20">
          <input type="search" v-model="searchText" placeholder="Search..." :class="[ '-mt-[80px] rounded-lg block w-full p-3 pe-10 h-12 border placeholder:text-[#9061F9] focus:ring-[#9061F9] focus:border-[#9061F9]', isDark ? 'bg-[#252525] text-white border-white placeholder:text-white' : 'text-[#9061F9] border-[#9061F9]']"/>
        </section>
        <div class="absolute inset-y-0 end-0 flex items-center pe-3 cursor-pointer z-10" @click="goToCard">
          <svg class="w-6 h-6" :class="isDark ? 'text-white' : 'text-[#9061F9]'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
          </svg>
        </div>
      </div>

      <div class="relative inline-block w-[90px]">
        <select id="mySelect" class="cursor-pointer appearance-none rounded-lg bg-white dark:bg-[#5850DD] border border-white dark:border-white text-white text-sm py-3 pl-3 pr-8 h-12 w-full focus:outline-none">
          <option class="bg-white text-[#6C63FF]">All</option>
          <option class="bg-white text-[#6C63FF]">Complete</option>
          <option class="bg-white text-[#6C63FF]">Incomplete</option>
        </select>

        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2">
          <svg id="arrowSVG" class="w-4 h-4 text-white transition-transform duration-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <button @click="toggleTheme" class="h-12 w-12 rounded-lg flex items-center justify-center bg-[#5850DD] text-white transition">
        <template v-if="isDark">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-sun" viewBox="0 0 16 16">
            <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708"/>
          </svg>
        </template>

        <template v-else>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278"/>
          </svg>
        </template>
      </button>
    </section>

    <div>
      <img id="white-icon" class="cursor-pointer w-12 h-12 ml-[1080px] mt-[350px]" src="https://img.icons8.com/ios11/512/228BE6/plus.png" alt=""/>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchText: '',
      timer: null,
      isDark: false,
    };
  },

  watch: {
    searchText(newVal) {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (!newVal) return;

        if (newVal.toLowerCase() === 'note') {
          this.$router.push({ name: 'Note' });
        } else {
          this.$router.push({ name: 'Empty' });
        }
      }, 2000);
    },
  },

  methods: {
    toggleTheme() {
      this.isDark = !this.isDark;
      if (this.isDark) {
        document.body.style.backgroundColor = '#252525';
        document.body.style.color = 'white';
      } else {
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
      }
    },
    goToCard() {
      if (this.searchText.toLowerCase() === 'note') {
        this.$router.push({ name: 'Note' });
      } else {
        this.$router.push({ name: 'Empty' });
      }
    },
  },
};
</script>


<style>
    body {
      overflow-y: hidden; 
      overflow-x: hidden;
    }
</style>