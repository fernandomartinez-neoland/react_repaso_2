interface peticiones{
  mostrar:any
}

function Hijo({mostrar}:peticiones) {

  return (
    <>
      <div className="bloque_img">
       
       {(mostrar.activo==="hijo"||mostrar.activo==="mostrar") && 
        <img src="https://i.pinimg.com/564x/79/5d/6f/795d6f71836855f85a48f6f66928ca0c.jpg" />
       }
        <button onClick={()=>mostrar.setActivo("hijo")}>Imagen Hijo</button>
      </div>
    </>
  );
}

export default Hijo;
