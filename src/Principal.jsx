function Principal() {
    return (
        <>
            <div className="container">
                {/* Fila superior: Título izquierda, Redes derecha */}
                <div className="row mb-4">
                    <div className="col-md-6">
                        <h1>Navidad fecha festiva</h1>
                    </div>
                    <div className="col-md-6 text-end">
                        <h1>25 de diciembre 2025</h1>
                    </div>
                </div>
                
                {/* Fila del carrusel centrado */}
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6"> {/* Ajusta el tamaño según necesites */}
                        <div id="carouselExampleIndicators" className="carousel slide">
                            <div className="carousel-indicators">
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                            </div>
                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    <img src="https://cdn.prod.website-files.com/649a2a6565618c064324ae7c/6760a009fc4e1af3d071a0b6_67609fd149c83323ef5f5b6f_pexels-lorna-pauli-1320744316-29788983.jpeg" className="d-block w-100 rounded" alt="..." />
                                </div>
                                <div className="carousel-item">
                                    <img src="https://fotografias.lasexta.com/clipping/cmsimages01/2019/12/10/7E762114-9E3C-4120-BE94-F32F2CC132E3/98.jpg?crop=800,450,x0,y41&width=1900&height=1069&optimize=high&format=webply" className="d-block w-100 rounded" alt="..." />
                                </div>
                                <div className="carousel-item">
                                    <img src="https://escapadas.mexicodesconocido.com.mx/wp-content/uploads/2024/11/Navidad-en-Mexico-2024-PORTADA.png" className="d-block w-100 rounded" alt="..." />
                                </div>
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <h1>Nombre: Heydan Mateo Cuarite Gomez CI:14303709 </h1>
            </div>
        </>
    );
}

export default Principal;
