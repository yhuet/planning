document.addEventListener("DOMContentLoaded", (event) => {
    // console.log("DOM fully loaded and parsed");

    function getActivityList(form){
        return form.querySelectorAll(".activity__checkbox:checked")
    }

    const form = document.getElementById("planning__form")
    const signups = document.getElementById("signups")
    form.addEventListener("input", (event) => {
        if (event.target.type == "checkbox") {
            signups.value = ""
            for (const checkbox of getActivityList(form)) {

                signups.value += checkbox.dataset.atitle + " (" + checkbox.dataset.aid +")" + "\n"
            }
        }
    });
    /* signups.addEventListener("invalid", (event => {
        console.log("signups:invalid", event)
    })) */

    var mailto = document.getElementById("mailto")
    var href = mailto.attributes.getNamedItem("href")
    var mailto_URL = new URL("mailto:");
    console.log("before: %o", mailto_URL)
    //mailto_URL = URL.parse("mailto:StockholmAmsterdamVarsovieSofiaCopenhague@gmail.com")
    //console.log("after: %o", mailto_URL)
    const username = document.getElementById("name")
    const subject_prefix = "Demande d'inscription "
    form.addEventListener("submit", (event) => {
        event.preventDefault()
        let list = getActivityList(form)
        // console.log(list)
        if (list.length == 0) {
            signups.setCustomValidity("Vide!")
        }

        //mailto_URL.searchParams.set("subject", )
        //mailto_URL.searchParams.set("body", signups.value)

        //console.log("after: %o", mailto_URL)
        mailto_URL.search = "?subject=" + encodeURIComponent(subject_prefix + username.value) + "&body=" + encodeURIComponent(signups.value)
        // console.log(mailto_URL.toString())

        //form.setAttribute("action", mailto_URL.toString())
        //console.log(form)

        mailto.href = mailto_URL.toString()
        //form.action = mailto_URL.toString()
        // mailto.style = "display: inline"
        mailto.click()
    });
    
});
