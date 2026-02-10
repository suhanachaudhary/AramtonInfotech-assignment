
function InfoToast() {

    const d2 = document.createElement("span");
    d2.innerHTML = "X";
    d2.style.position = "absolute";
    d2.style.right = "6px"
    d2.style.margin = "0 0 26px 2px"
    d2.style.cursor = "pointer"

    const infoMsg = () => {
        const d = document.createElement("span");
        d.innerHTML = "This is info toaster..";
        d.style.backgroundColor = "blue";
        d.style.color = "white";
        d.style.padding = "8px 16px 8px 16px"
        d.style.marginRight = "8px"
        d.style.borderRadius = "6px"
        d.style.width = "250px"
        d.style.position = "absolute";
        d.style.bottom = "130px";
        d.style.right = "30px"

        const r = document.getElementById("root");
        r.appendChild(d);
        d.appendChild(d2);

        setTimeout(() => {
            d.style.display = "none";
        }, 3000)

    }
    return (
        <>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 mr-4" onClick={infoMsg}>Info</button>
        </>
    )
}

export default InfoToast;