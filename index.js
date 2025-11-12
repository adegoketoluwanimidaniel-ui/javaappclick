const usernameInput =document.querySelector(".username-btn");
const passwordInput = document.querySelector(".password-btn");
const signinBtn = document.querySelector(".signin-btn");

signinBtn.addEventListener("click", function(){
    const usernameValue = usernameInput.value;
    const passwordValue = passwordInput.value;

    if (usernameValue =="appclickict" && passwordValue ==="appclick1234" ){
    alert("login");
}else{alert("wrong password or username")};
})
