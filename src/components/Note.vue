<template>
    <div>
      <!-- HEADER -->
      <div class="text-center font-bold text-3xl py-[60px]">
        <h1>TODO LIST</h1>
      </div>    
  
      <!-- SEARCH & FILTER & THEME BUTTON -->
      <section class="max-w-[760px] mx-auto flex items-start space-x-2">
        <div class="relative flex-1">
          <label for="search" class="sr-only">Search</label>
          <div class="relative">
            <input 
              type="search" 
              id="search" 
              :class="['rounded-lg block w-full p-3 pe-10 h-12 border placeholder:text-[#9061F9] focus:ring-[#9061F9] focus:border-[#9061F9]', isDark ? 'bg-[#252525] text-white border-white placeholder:text-white focus:ring-white focus:border-white shadow-lg' : 'text-[#9061F9] border-[#9061F9]']" 
              placeholder="Search note..."
            />
            <div class="absolute inset-y-0 end-0 flex items-center pe-3 cursor-pointer z-10" @click="$router.push('/empty')">
              <svg class="w-6 h-6" :class="isDark ? 'text-white' : 'text-[#9061F9]'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
              </svg>  
            </div>
          </div>
        </div>
  
        <!-- FILTER -->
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
  
        <!-- THEME TOGGLE -->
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
  
      <!-- PLUS BUTTON -->
      <div>
        <img @click="openCreate" class="cursor-pointer w-12 h-12 ml-[1210px] mt-[450px]" src="https://img.icons8.com/ios11/512/228BE6/plus.png" alt="Add Note">
      </div>
  
      <!-- NOTES LIST -->
      <div class="ml-[620px] -mt-[450px]">
        <div v-for="(n,) in notes" :key="n.id" :ref="'note'+n.id">
          <div class="flex items-center mb-4 font-bold">
            <input type="checkbox" :id="'cb-'+n.id" class="cursor-pointer peer w-4 h-4 border-[#9061F9] text-blue-600 rounded-sm focus:ring-2 focus:ring-brand-soft bg-transparent dark:bg-transparent checked:bg-[#9061F9]">
            <label :id="'label'+n.id" :for="'cb-'+n.id" class="select-none ms-2 text-sm font-medium text-heading peer-checked:line-through peer-checked:text-gray-400">
              {{ n.text }}
            </label>
          </div>
          <div class="flex items-center w-[500px] my-4">
            <div class="flex-1 h-px bg-[#9061F9]"></div>
            <button @click="openEdit(n.id)" class="ml-4 text-gray-400 hover:text-[#9061F9] transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil -mt-[30px]" viewBox="0 0 16 16">
                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
              </svg>
            </button>
            <button @click="deleteNote(n.id)" class="ml-3 text-gray-400 hover:text-red-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash -mt-[30px]" viewBox="0 0 16 16">
                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
  
      <!-- MODAL -->
      <div v-if="isOpen" class="fixed inset-0 flex items-center justify-center z-50" :class="isDark ? 'bg-black bg-opacity-80' : 'bg-black bg-opacity-40'">
        <div class="rounded-2xl w-full max-w-xl px-8 py-6 border transition" :class="isDark ? 'bg-gray-900 text-white border-gray-600' : 'bg-white text-gray-900 border-gray-300'">
          <h2 class="text-center text-xl font-semibold mb-6">
            {{ currentLabelId === null ? 'NEW NOTE' : 'EDIT NOTE' }}
          </h2>
          <input v-model="note" type="text" :placeholder="currentLabelId === null ? 'Input your note...' : 'Note edit'" class="w-full border-2 rounded-lg px-4 py-3 mb-10 focus:outline-none focus:ring-2 transition" :class="isDark ? 'bg-gray-800 text-white border-gray-600 placeholder-gray-500 focus:ring-indigo-500' : 'bg-white text-gray-900 border-indigo-400 placeholder-indigo-300 focus:ring-indigo-400'"/>
          <div class="flex justify-between">
            <button @click="isOpen = false" class="px-8 py-3 border-2 rounded-lg font-semibold transition" :class="isDark ? 'border-indigo-500 text-indigo-500 hover:bg-gray-700': 'border-indigo-500 text-indigo-500 hover:bg-indigo-50'">CANCEL</button>
            <button @click="apply" class="px-8 py-3 rounded-lg font-semibold text-white transition" :class="isDark ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-indigo-500 hover:bg-indigo-600'">{{ currentLabelId === null ? 'APPLY' : 'SAVE' }}</button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  let noteId = 3 // boshlang'ich Note #1, #2, #3 bor
  
  export default {
    data() {
      return {
        isDark: false,
        isOpen: false,
        note: '',
        currentLabelId: null,
        notes: [
          { id: 1, text: 'NOTE #1' },
          { id: 2, text: 'NOTE #2' },
          { id: 3, text: 'NOTE #3' },
        ]
      }
    },
    methods: {
      openCreate() {
        this.currentLabelId = null
        this.note = ''
        this.isOpen = true
      },
  
      toggleTheme() {
        this.isDark = !this.isDark
        document.body.style.backgroundColor = this.isDark ? '#252525' : 'white'
        document.body.style.color = this.isDark ? 'white' : 'black'
      },
  
      openEdit(id) {
        this.currentLabelId = id
        const n = this.notes.find(note => note.id === id)
        this.note = n ? n.text : ''
        this.isOpen = true
      },
  
      apply() {
        if (this.currentLabelId !== null) {
          // edit note
          const n = this.notes.find(note => note.id === this.currentLabelId)
          if (n) n.text = this.note
        } else {
          // new note
          noteId++
          this.notes.push({ id: noteId, text: this.note })
        }
        this.isOpen = false
      },
  
      deleteNote(id) {
        this.notes = this.notes.filter(n => n.id !== id)
      }
    }
  }
  </script>
  