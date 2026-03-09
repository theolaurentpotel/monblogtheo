const root = document.getElementById('root');

ReactDOM.createRoot(root).render(
 <div style={{backgroundColor:"#e6c9a8", padding:"20px", fontFamily:"Arial"}}>
    
    <h1 style={{textAlign:"center"}}>React introduction</h1>
    <hr style={{width:"60%"}} />

    <div style={{textAlign:"center"}}>
      <img 
        src="https://cdn.discordapp.com/attachments/1419592979915739186/1480520356686069830/maquette.png?ex=69aff987&is=69aea807&hm=f8957ec6d4e51ee0e6ff122aa9060ce43972a832f49a111456bd7b68325102b3&"
        alt="code"
        style={{width:"500px", marginTop:"20px"}}
      />
    </div>

    <div style={{
      border:"1px solid black",
      width:"60%",
      margin:"20px auto",
      padding:"10px"
    }}>
      <ul>
        <li><a href="#">Intro-js</a></li>
        <li><a href="#">Intro-react</a></li>
        <li><a href="#">Intro-react-js</a></li>
      </ul>
    </div>

    <div style={{
      border:"1px solid black",
      width:"60%",
      margin:"20px auto",
      padding:"10px"
    }}>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum
        dignissimos eveniet quod officiis. Omnis velit, magni perspiciatis
        possimus minus iusto necessitatibus atque temporibus placeat iure
        sunt voluptatibus non odit sequi.
      </p>
    </div>

  </div>
    
);

