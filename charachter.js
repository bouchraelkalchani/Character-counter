try {
  // j ai initialiser des variables et selectionne les el html
  let body = document.querySelector('body')
  let btn_mode = document.querySelector('#btn_mode')
  let textarea = document.querySelector('#textarea')
  let total = document.querySelector('.total')
  let word = document.querySelector('.word')
  let sentence = document.querySelector('.sentence')
  let excludeSpacesCheckbox = document.querySelector('#excludeSpaces')
  let seeMoreBtn = document.querySelector('#seeMore')
  let setCharLimitCheckbox = document.querySelector('#setCharLimit')
  let charLimitInput = document.querySelector('#charLimitInput')
  let fullText = ''
  let showAll = false
  let charLimitForSeeMore = 4 
  let charLimit = null
  let logo=document.querySelector('#logo')
  let btn_img=document.querySelector('#btn_img')
  let divlettbig = document.querySelector('#divlettbig')
  let readingTimeEl = document.querySelector('.reading-time')
  // le mode sombre - clair
  btn_mode.addEventListener('click', function () {
    // Passer du mode clair =>sombre
    if (body.classList.contains('light')) {
      body.classList.remove('light')
      body.classList.add('dark')
      btn_mode.classList.remove('light')
      btn_mode.classList.add('dark')
      btn_img.src='icon-sun.svg'
      textarea.style.backgroundColor = "rgb(66, 64, 64)"
      textarea.style.color='#E0E0E0'
      logo.src="logo-dark-theme.svg"
      seeMoreBtn.style.backgroundColor='#E0E0E0'
    } else { // Passer du mode sombre =>clair
      body.classList.remove('dark')
      body.classList.add('light')
      btn_mode.classList.remove('dark')
      btn_mode.classList.add('light')
      btn_img.src='icon-moon.svg'
      textarea.style.backgroundColor = "var(--background-color)"
      textarea.style.color='#27282C'
      logo.src="logo-light-theme.svg"
      seeMoreBtn.style.backgroundColor='#aaa'
    }
  })

  // j ai affecte des lettres a cette variable

  // affiche pour chaque lettre char + barre pourcentage+ nb occurence+pourcentage
  function fct_letters(text) {
    
    divlettbig.classList.add('divlettbig')
    let span = document.querySelector("#spansee")

    // Supprime elemnts anciens pour eviter duplic
    divlettbig.innerHTML = ''; // ✅ meilleure méthode que querySelectorAll().forEach(remove)

    // Affiche ou cache le span d'information selon le texte est vide ou non
    span.style.display = text ? "none" : "inline-block";

    let deja = [];
    for (let i = 0; i < text.length; i++) {
      let lettre = text[i];
      if (!deja.includes(lettre) && lettre !== "." && lettre !== ",") {
        deja.push(lettre)
        //pur ajouter lettre =>page
        let p = document.createElement('p')
        p.classList.add('letterP')
        p.textContent = lettre === " " ? "␣" : lettre.toUpperCase()
        let letter_row = document.createElement('div')
        //pur ajouter pourcentage width de lettre => page
        let divlett = document.createElement('div')
        letter_row.classList.add('letter-row')
        divlett.classList.add('divlett')
        //pur ajouter nb et pourcnt de lettre=> page
        let count = text.split(lettre).length - 1;
        let pourcent = ((count / text.length) * 100).toFixed(2)
        //pour former le pourcent sur viv
        let pourcentDiv = document.createElement('div')
        pourcentDiv.classList.add('pourcent')
        pourcentDiv.style.width = `${pourcent}%`;
        letter_row.append(p)
        divlett.append(pourcentDiv)
        letter_row.append(divlett)
        //afficher nb et pourcnt page
        let statistique = document.createElement('span')
        statistique.classList.add('statistique')
        statistique.textContent = `${count} (${pourcent}%)`;
        
        letter_row.append(statistique)
        divlettbig.append(letter_row)
        
        // cond espaces execlus
        if (excludeSpacesCheckbox.checked && lettre === " ") continue;
      }
    }
  }

  // event textearea input
  textarea.addEventListener('input', () => {
    let val = textarea.value;
    // Couper le texte s’il depasse la limite 
    if (charLimit && val.length > charLimit) {
      textarea.value = val.slice(0, charLimit)
    }
    divlettbig.style.display='block';
    fullText = textarea.value.replace(/[^a-zA-Z.,\s]/g, "")
    updateStats()
  })

  // event spaces exclus
  // excludeSpacesCheckbox.onchange = () => textarea.dispatchEvent(new Event('input'))
  excludeSpacesCheckbox.addEventListener('change', () => {
    updateStats() // ✅ plus explicite que de redéclencher input
  })

  // Afficher ou cacher set char limit => input  
  setCharLimitCheckbox.addEventListener('change', () => {
    if (setCharLimitCheckbox.checked) {
      charLimitInput.style.display = 'inline-block';
      charLimitInput.focus()
    } else {
      charLimitInput.style.display = 'none';
      charLimit = null; //RENITIALISER limit
      updateStats()
    }
  })

  // quand util saisir limit char
  charLimitInput.addEventListener('input', () => {
    let val = parseInt(charLimitInput.value)
    //verifier val entier>0
    if (val > 0 && val.toString() === charLimitInput.value.trim()) {
      charLimit = val
    } else {
      charLimit = null
    }
    updateStats()
    
  })
// --- Fonction Approx Reading Time --- 
function approxReadingTime(text, mpm = 200) {
  if (!text || typeof text !== 'string') return 'Approx reading time: 0 minute'
  let parts = text.trim().split(/\s+/);
  let words = 0;
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] !== "") words++;
  }

  let minutesFloat = words / mpm
  let minutes = Math.floor(minutesFloat)
  let seconds = Math.ceil((minutesFloat - minutes) * 60) 
  if (words === 0) return `Approx reading time: ${seconds} sec`
  if (seconds===60){
     minutes+=1
     seconds=0
  }
  if (minutesFloat < 1) return `Approx reading time: Less than 1 min <=>${seconds} sec`
  if (minutesFloat ==1) return 'Approx reading time: 1 minute'
  if (minutesFloat <2) return `Approx reading time: More than 1 min <=> ${minutes} min ${seconds} sec`
  return `Approx reading time: ${minutes} minutes ${seconds} sec`
}
  // fct update les stats
  function updateStats() {
    // aff / cache btn see more
    if (fullText.length > charLimitForSeeMore) {
      seeMoreBtn.style.display = 'inline-block'
    } else {
      seeMoreBtn.style.display = 'none'
      showAll = false    
      seeMoreBtn.textContent = 'See More'
    }
    
    //le text affiche 
    let displayText = fullText
    if (!showAll && fullText.length >= charLimitForSeeMore) {
      displayText = fullText.slice(0, charLimitForSeeMore)
    }

    // applique limit 
    if ( charLimit !== undefined && charLimit !== null && displayText.length > charLimit) {
      displayText = displayText.slice(0, charLimit)
    }

    // Supprimer les espaces si option =checkd
    let text = excludeSpacesCheckbox.checked ? displayText.replace(/\s/g, "") : displayText

    total.textContent = (excludeSpacesCheckbox.checked ? fullText.replace(/\s/g, "").length : fullText.length)
    // Compter les mots (spares par des espaces)
    let mots = fullText.trim().split(/\s+/).filter(el => el)
    word.textContent = mots.length;
    // Compter les phrases (separes par . ou ,)
    let phrases = fullText.split(/[.,]+/).filter(el => el)
    sentence.textContent = phrases.length

    // update les stats lettres
    fct_letters(text)
    // --- calcul du temps de lecture ---
readingTimeEl.textContent = approxReadingTime(fullText)
  }

  // btn see more event
  seeMoreBtn.addEventListener('click', () => {
    showAll = !showAll
    seeMoreBtn.textContent = showAll ? 'See Less' : 'See More'

    updateStats()  
  })
} catch (error) {
  console.log(error)
}


