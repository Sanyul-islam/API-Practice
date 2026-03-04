// const url = "https://jsonplaceholder.typicode.com/users"
//   .then((response) => response.json())
//   .then((data) => console.log(data));

function userInfo() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => loadData(data));
}
const loadData = (id) => {
  const userContainer = document.getElementById("display-user");
  userContainer.innerText = "";
  id.forEach((id) => {
    const user = document.createElement("div");
    user.innerHTML = `
     <div class="user-card p-4 text-center border-solid border-2 border-orange-100">
        <h2 class="font-bold">Name: ${id.name}</h2>
        <h4 class="font-bold">User name: ${id.username}</h4>
        <p class="">email: ${id.email}</p>
        <p class="">address: ${id.address.street}</p>
        <p class="">phone: ${id.phone}</p>
        <p class="">website: ${id.website}</p>
        <p class="">company: ${id.company.name}</p>
      </div>
    `;
    // console.log(user)
    userContainer.appendChild(user);
  });
};
function comments() {
  fetch("https://jsonplaceholder.typicode.com/comments")
    .then((response) => response.json())
    .then((data) => loadCmt(data));
}

const loadCmt = (comment) => {
  const userContainer = document.getElementById("display-user");
  userContainer.innerText = "";
  console.log(comment);

  comment.forEach((cmt) => {
    const cmtCard = document.createElement("div");
    cmtCard.className =
      "cmt-card p-4 text-center border-solid border-2 border-sky-200";
    // console.log(cmt)
    cmtCard.innerHTML = `
            <h2 class="font-bold">Name: ${cmt.name}</h2>
            <p>Email: ${cmt.email}</p>
            <p>Comment: ${cmt.body}</p>
            `;
    userContainer.appendChild(cmtCard);
  });
};