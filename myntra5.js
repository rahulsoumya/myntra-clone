import React from "react";
import ReactDOM from "react-dom/client";





//Header
//Body
//Fotter
function Header(){
    return(
        <div className="heading">
            <img className="img" src="https://www.freepnglogos.com/uploads/logo-myntra-png/myntra-logo-m-png-3.png "/>
            <div className="option" >
            <button className="opt">Men</button>
            <button className="opt">Women</button>
            <button className="opt">Kids</button>
            <button className="opt">Home and living</button>
            <button className="opt">studio</button>
            </div>
            <input className="search" placeholder="search for your fav product"/>
            <div className="info">
                <button className="inf">whishlist</button>
                <button className="inf">bag</button>
                <button className="inf" >profile</button>
            </div>
        </div>
    )
}


function Card(props){
    return(
        <div style={{border:"2px solid black" ,padding:"2px" ,margin :"10px", backgroundColor:"green" ,color:"white"}}>
            <img src={props.img} height ="180px" width="200px"/>
            <div style={{textAlign:"center"}}>
                <h2>{props.cloth}</h2>
                <h1>{props.offer}</h1>
                <h2>shope Now</h2>
                <h2>price:{props.price}</h2>
            </div>
        </div>
    )
}

function Footer() {
  return (
    <div style={{ backgroundColor: "#111", color: "#fff", padding: "40px 60px", marginTop: "50px" }}>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(4, 1fr)", 
        gap: "40px" 
      }}>

        {/* COLUMN 1 */}
        <div>
          <h3>ONLINE SHOPPING</h3>
          <p>Men</p>
          <p>Women</p>
          <p>Kids</p>
          <p>Home & Living</p>
          <p>Beauty</p>
        </div>

        {/* COLUMN 2 */}
        <div>
          <h3>CUSTOMER POLICIES</h3>
          <p>Contact Us</p>
          <p>FAQ</p>
          <p>T&C</p>
          <p>Terms Of Use</p>
          <p>Track Orders</p>
        </div>

        {/* COLUMN 3 */}
        <div>
          <h3>USEFUL LINKS</h3>
          <p>Blog</p>
          <p>Careers</p>
          <p>Site Map</p>
          <p>Corporate Information</p>
        </div>

        {/* COLUMN 4 */}
        <div>
          <h3>KEEP IN TOUCH</h3>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>YouTube</p>
        </div>

      </div>

      {/* BOTTOM LINE */}
      <div style={{ textAlign: "center", marginTop: "40px", borderTop: "1px solid gray", paddingTop: "20px" }}>
        <p>© 2025 Myntra Clone | Built by Rahul 💻</p>
      </div>

    </div>
  );
}


const arr = [
  {
    cloth: "T-Shirt",
    offer: "30-40% OFF",
    price:"2000",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    cloth: "Jeans",
    offer: "50-60% OFF",
    price:200,
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    cloth: "Shirt",
    offer: "40-50% OFF",
    price:2500,
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    cloth: "Shoes",
    offer: "30-80% OFF",
    price:5000,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    cloth: "Hoodie",
    offer: "45% OFF",
    price:500,
    img: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    cloth: "Jacket",
    offer: "35% OFF",
    price:200,
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5"
  },
  {
    cloth: "Cap",
    offer: "20% OFF",
    price:3000,
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    cloth: "Sneakers",
    offer: "55% OFF",
    price:7000,
    img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782"
  },
  {
    cloth: "Sweater",
    offer: "40% OFF",
    price:1681,
    img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a"
  },
  {
    cloth: "Track Pant",
    offer: "60% OFF",
    price:499,
    img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a3"
  }
];


function App(){
    return(
     <>     
    <Header/>
        <div  className ="middle"style={{display:"flex" ,gap:"10px",flexWrap:"wrap"}}>
            {/* <Card cloth="t-shirt" offer="30-40%off"/>
            <Card cloth="jeans" offer="80-70%off"/>
            <Card cloth="shirt" offer="60-40%off"/>
            <Card cloth="shoes" offer="30-80%off"/>
            <Card cloth="jacket" offer="30-70%off"/>
            <Card cloth="kurta" offer="30-40%off"/>
            <Card cloth="t-shirt" offer="30-40%off"/>
            <Card cloth="boots" offer="30-60%off"/>
            <Card cloth="t-shirt" offer="30-90%off"/> */}
            {
            arr.map((value,index)=><Card  key ={index} cloth = {value.cloth} offer={value.offer}  img ={value.img} price = {value.price}/>)    // it return array so we dont use for loop
            }
        </div>
    <Footer/>
    </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);


