// Transparent enamel icons. The outline stays readable on every village skyline.
function townIcon17(i){
 const paths=[
 '<path fill="#637dae" d="M9 51Q10 34 30 32Q50 34 51 51L30 57Z"/><path fill="#fcd199" d="M15 25Q15 48 30 46Q45 48 45 25"/><path fill="#526284" d="M8 36L12 16L30 8L48 16L52 36L40 31L30 27L20 31Z"/><path fill="#f1b548" d="M5 7Q13 24 30 20Q47 24 55 7Q51 29 30 28Q9 29 5 7Z"/><path fill="#ff7240" d="M30 9L36 20L30 26L24 20Z"/><path d="M22 35h2m12 0h2"/>',
 '<path fill="none" stroke-width="5" d="M21 19V8Q30 2 39 8V19"/><path fill="#93552e" d="M9 18Q9 12 18 12H42Q51 12 51 18L56 49L42 55H18L4 49Z"/><path fill="#df9852" d="M12 16L16 51H44L48 16Z"/><path fill="#f8bb6a" d="M8 15Q30 9 52 15L49 29L30 37L11 29Z"/><path fill="#8a3e23" d="M25 31H35V46H25Z"/><path fill="#ffdd78" d="M23 28H37V37H23Z"/>',
 '<path fill="#644298" d="M30 2L39 14L55 17L50 34L54 43L36 50L30 58L23 49L5 44L10 32L5 16L21 13Z"/><circle cx="30" cy="30" r="20" fill="#ce95ff" stroke="#ffe18a"/><path fill="#7349b3" d="M30 12L46 28L30 49L14 28Z"/><path fill="#fff4ab" stroke="#ffcb54" d="M30 6L35 24L51 29L35 34L30 53L25 34L9 29L25 24Z"/>',
 '<path fill="#eda358" d="M8 28L5 5L23 16Q30 13 37 16L55 5L52 28Q61 51 30 55Q0 51 8 28Z"/><path fill="#fff4d4" d="M7 35L23 38Q30 30 37 38L53 35Q50 54 30 55Q9 52 7 35Z"/><path fill="#643823" d="M26 38H34L30 42Z"/><path d="M19 28v4m22-4v4M24 45q4 3 6-2q3 5 7 2" fill="none"/><path fill="#d06653" d="M11 14L13 23L18 20ZM49 14L47 23L42 20Z"/>',
 '<path fill="#d9ffff" d="M21 8H39V26Q65 47 39 54H21Q-5 47 21 26Z"/><path fill="#9960d0" d="M13 37Q21 33 30 37Q39 40 47 35Q55 48 38 51H22Q8 47 13 37Z"/><path fill="#d39251" d="M21 4H39L36 17H24Z"/><path fill="#ffd579" d="M17 14H43V21H17Z"/><path stroke="#fff" d="M20 40l-1 3"/><path fill="#ffdc58" d="M48 9L51 16L57 19L51 22L48 29L45 22L39 19L45 16Z"/>',
 '<g fill="#d7edff"><path d="M5 4L17 8L48 41L41 48L9 17Z"/><path d="M55 4L43 8L12 41L19 48L51 17Z"/></g><path fill="#c96936" d="M8 46L14 52L9 57L3 51ZM52 46L46 52L51 57L57 51Z"/><path fill="#ffcb56" d="M4 37L8 33L27 52L23 56ZM56 37L52 33L33 52L37 56Z"/>',
 '<path fill="#b33129" d="M10 10H50V42L30 56L10 42Z"/><path fill="none" stroke="#ffda72" d="M15 12V40L30 50L45 40V12"/><path fill="#ffcb56" d="M4 6H56V13H4ZM22 8L30 2L38 8L30 15Z"/><path fill="none" stroke="#ffe291" stroke-width="4" d="M39 26C24 9 13 37 30 38C42 39 34 23 28 30"/>',
 '<path fill="#f3b543" d="M23 19L15 5L28 9L39 4L46 10L37 20Q71 54 36 54H20Q-5 50 23 19Z"/><path d="M21 19H40L38 24H22Z" fill="#ba4924"/><circle cx="30" cy="39" r="10" fill="#ffdf88"/><path d="M27 36H33V42H27Z" fill="#a45b26"/>'
 ]
 return `<svg class=ink17 viewBox="0 0 60 60" aria-hidden="true" stroke="#422128" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${paths[i]}</svg>`
}
function scrollIcon17(){
 return '<svg viewBox="0 0 56 56" aria-hidden="true" fill="#ffe7a3" stroke="#4e2b22" stroke-width="2.7" stroke-linejoin="round"><path d="M10 9H47L40 46H5Z"/><path d="M8 5H48Q55 7 51 15H12Q6 14 8 5ZM5 41H43Q40 46 44 51H6Q0 46 5 41Z" fill="#ce853c"/><path d="M17 22H38M15 28H36M14 34H28"/><path fill="#c53529" d="M33 37L39 30L47 35L43 43L36 44Z"/></svg>'
}
function switchTasks17(){
 const box=document.querySelector('.tasks17'),toggle=box.querySelector('.fold17')
 const opened=box.classList.toggle('expanded17',getComputedStyle(box.lastElementChild).display==='none')
 box.classList.toggle('folded17',!opened);toggle.setAttribute('aria-expanded',String(opened))
}
