const synonimArr = (arr) =>{
    const htmlElement = arr.map(el => `<span class ="btn"> ${el} </span>`)
    return htmlElement.join(" ")
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadSpinner = (status) =>{
    if(status){
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('word-container').classList.add('hidden')
    }
    else {
        document.getElementById('word-container').classList.remove('hidden')
        document.getElementById('spinner').classList.add('hidden')
    }
}

const loadLesson = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(val => displayBtn(val.data))
}

const removeBtn = () => {
    const lessonBtn = document.querySelectorAll('.lesson-btn');
    lessonBtn.forEach(btn => btn.classList.remove('active'));
}
const loadWord = (id) => {
    loadSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(json => {
            removeBtn()
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            clickBtn.classList.add('active')
            displayWord(json.data)
        })
}

const loadDetails = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(data => displayWordDetails(data.data))
}

const displayWordDetails = (words) => {
    const detailContainer = document.getElementById('detail-container');
    detailContainer.innerHTML = `
          <div>
              <h2 class="font-bold text-2xl">${words.word ? words.word : "missing"} (<i class="fa-solid fa-microphone-lines"></i> : ${words.pronunciation ? words.pronunciation : "missing"})</h2>
          </div>
          <div>
            <h3 class ="font-bold">Meaning</h3>
            <p>${words.meaning ? words.meaning : "missing"}</p>
          </div>
          <div>
            <h3 class ="font-bold">Example</h3>
            <p>${words.sentence ? words.sentence : "missing"}</p>
            </div>
             <div>
                <h3 class ="font-bold">সমার্থক শব্দ গুলো</h3>
              <div>${synonimArr(words.synonyms)}
             </div>       
    `
    document.getElementById("my_modal_5").showModal();
}
const displayWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = "";

    if (words.length === 0) {
        wordContainer.innerHTML = `
        <div class="text-center col-span-full space-y-4">
            <img class ="mx-auto" src="./assets/alert-error.png" alt="">
            <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold font-bangla text-3xl">নেক্সট Lesson এ যান</h2>
        </div>
        `
        loadSpinner(false)
        return;
    }

    for (let word of words) {
        // console.log(word)
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="hero bg-base-200">
         <div class="hero-content text-center">
           <div class="max-w-md">
             <h1 class="text-5xl font-bold">${word.word ? word.word : "শব্দ পাওয়া যায়নী"}</h1>
            <p class="py-6">${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নী"} | ${word.pronunciation ? word.pronunciation : "পাওয়া যায়নী"}</p>
            <div class ="flex justify-between items-between">
                <button onclick="loadDetails(${word.id})" class ="btn"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick ="pronounceWord('${word.word}')" class ="btn"><i class="fa-solid fa-volume-low"></i></button>
            </div>
        </div>
       </div>
      </div>
        `
        wordContainer.appendChild(card);
    };
    loadSpinner(false)
}
const displayBtn = (lessons) => {
    const container = document.getElementById('level-container');

    for (let lesson of lessons) {
        const divbtn = document.createElement('div');
        divbtn.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick = "loadWord(${lesson.level_no})" class ="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>
        `
        container.appendChild(divbtn);
    }
}

loadLesson()

document.getElementById('search-btn').addEventListener('click', () =>{
    const input = document.getElementById('input-val');
    const inputVal = input.value.trim().toLowerCase();

    const url = "https://openapi.programming-hero.com/api/words/all";
    fetch(url)
    .then(res => res.json())
    .then(data => {
        const searchWord = data.data;
        const showingVal = searchWord.filter(word => word.word.toLowerCase().includes(inputVal))
        displayWord(showingVal)
    })
})