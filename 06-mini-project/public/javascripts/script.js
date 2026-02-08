let textToCamalCase = (str)=>{
    return str.split(" ").map((val, idx)=>idx == 0 ? val : val.charAt(0).toUpperCase()+val.split("").filter((item, idx)=>idx != 0).join("")).join("")
}
