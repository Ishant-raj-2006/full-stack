const doHomework =() =>{
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Homework Done !");
        },3000);
    });
};
const revision = () => {
    return new Promise((resolve) => {
        setTimeout(() =>{
            resolve("Rvision c=Completed!");
        },3000);
    });
};
const playGame = () => {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Played Games");
        }, 3000);
    });
};

doHomework()
.then((res) => {
    console.log(res);
    return revision();
})
.then((res)=>{
    console.log(res);
    return playGame();
})
.then((res)=>{
    console.log(res);
})
.catch((err)=> console.log(err));