fetch("https://jsonplaceholder.typicode.com/posts")
.then(res=>res.json())//by using this we can get the json data from the response
  .then(data => console.log(data))//it will print the array of posts
  .catch(error => console.error('Error fetching data:', error));//handling error if any occurs during fetch
  async function details()
  {;
 
    let res1=await fetch("https://jsonplaceholder.typicode.com/posts");
    let data1=await res1.json();
    console.log("data is:",data1);
  }
    details()