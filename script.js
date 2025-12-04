const record_btn=document.querySelector(".btn.record");
const record_text=document.querySelector(".record-text");
const text_area=document.querySelector(".text");
text_area.readOnly=true;

//speech Recognition

const speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition=new speechRecognition();
recognition.continuous=true;
recognition.interimResults=true;
recognition.lang="en-US";

record_btn.addEventListener("click",function(){
    if(record_btn.classList.contains("record")){
        record_btn.classList.remove("record");
        record_btn.classList.add("stop");
        record_btn.innerHTML=`<i class="fa-solid fa-microphone-slash"></i>`;
        record_text.textContent="Stop Recording";

        recognition.start();
    }
    else{
        record_btn.classList.remove("stop");
        record_btn.classList.add("record");
        record_btn.innerHTML=`<i class="fa-solid fa-microphone"></i>`;
        record_text.textContent="Start Recording";

        recognition.stop();
    }
})

recognition.addEventListener("result",function(event){
    let text="";
    for(let i=0;i<event.results.length;i++){
        text+=event.results[i][0].transcript;
    }
    text_area.value=text;
})


