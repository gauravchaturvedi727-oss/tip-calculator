window.onload = () => {
    document.querySelector('#calculate').onclick = CalculateTip;
}

function CalculateTip(){
    let amount = document.querySelector('#amount').value;
    let select = document.querySelector('#services').value;
    let persons = document.querySelector('#persons').value;

    if(amount === '' && select === 'Select'){
        alert('Please enter valid values');
        return;
    }
    if(persons === 1){
        document.querySelector('#each').style.display = 'none';
    }
    else{
        document.querySelector('#each').style.display = 'block';
    }
    let total = (amount * select) / persons;
    total = total.toFixed(2);
    document.querySelector('.tip').style.display = 'block';
    document.querySelector('#total').innerHTML = total;
}