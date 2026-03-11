let addBtn = document.getElementById("add");

addBtn.addEventListener("click", function () {
    let item = document.getElementById("item").value;
    let list = document.getElementById("list");

    (function addWord(index) {
        if (index >= item.split(" ").length) return;
        let word = item.split(" ")[index].trim();
        if (word !== "") {
            let listItem = document.createElement("li");
            listItem.innerHTML = word;
            list.appendChild(listItem);
        }
        addWord(index + 1);
    })(0);

    (function color(index) {
        if (index >= list.children.length) return;
        if (index % 2 == 0) {
            list.children[index].style.background = "white";

        }
        else {
            list.children[index].style.background = "yellow";
        }
        color(index + 1);
    })(0);

    let removedCount = 0;

    let removeBtn = document.getElementById("remove");
    removeBtn.addEventListener("click", function () {
        let target = document.getElementById("item").value.toLowerCase().trim();
        if (target === "") return;

        let list = document.getElementById("list");
        let removedContainer = document.getElementById("removedItems");

        (function remove(index) {
            if (index >= list.children.length) return;

            if (list.children[index].innerHTML.toLowerCase() === target) {
                
                let removedDiv = document.createElement("div");
                removedDiv.innerHTML = list.children[index].innerHTML;
                removedDiv.style.color = "red";
                removedDiv.style.fontWeight = "bold";
                removedContainer.appendChild(removedDiv);

                list.removeChild(list.children[index]);

                removedCount++;
                let counter = document.getElementById("counter");
                if (!counter) {
                    counter = document.createElement("div");
                    counter.id = "counter";
                    counter.style.color = "green";
                    removedContainer.appendChild(counter);
                }
                counter.innerHTML = "Items removed:" + removedCount;

                return;

            }
            remove(index + 1)
        })(0);
    })


    document.getElementById("item").value = "";
    
})