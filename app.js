let inputBox=document.getElementById('inputBox');
let buttons=document.querySelectorAll('button');

let string='';

buttons.forEach(element => {
    element.addEventListener('click', (b =>{
        if(b.target.innerText==='=') try{
            string=eval(string);
            inputBox.value=string;
        }
        catch{
            inputBox.value="Error";
        }
        else if(b.target.innerText==='AC'){
            string='';
            inputBox.value=string;
        }
        else if(b.target.innerText==='DEL'){
            string=string.slice (0, -1);
            inputBox.value=string;
        }
        else if(b.target.id==='plusminus'){
            string=string(-eval(string));
            inputBox.value=string;
        }
        else{
            string +=b.target.innerText;
            inputBox.value=string;
        }
    }));
}
)