<script>

const portada = document.querySelector(".portada");
const documental = document.querySelector("#documental");

documental.style.display = "none";

document.getElementById("comenzar").addEventListener("click", () => {

    portada.classList.add("ocultar");

    setTimeout(() => {
        portada.style.display = "none";
        documental.style.display = "block";

        documental.scrollIntoView({
            behavior:"smooth"
        });

    },1000);

});

</script>