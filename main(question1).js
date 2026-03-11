document.getElementById("Execute").addEventListener("click", function () {

    let sentence = document.getElementById("sentence").value;

    //sentence = sentence.replace(",", "");//will only look for these specific ones 
    //sentence = sentence.replace("!", "");
    //sentence = sentence.replace("*", "");
    //sentence = sentence.replace(":", "");
    //sentence = sentence.replace(";", "");

    sentence = sentence.replace(/[^ a-zA-Z0-9]/g, "");

    let words = sentence.split(" ").filter(word => word !== " ");
    let wordCount = words.length;

    document.getElementById("sent-count").value = wordCount;

    document.getElementById("words").innerHTML = "Sentence: <u>" + sentence +
        "</u><br>Words:" + wordCount;
        

})