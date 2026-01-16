const resultado = document.getElementById("result");
resultado.textContent = "jqahsgdljkhawgssdljkahj";
const input = document.getElementById("name");


input.addEventListener("input", (e)=>{
 resultado.textContent=input.value
})