import { ClipLoader, HashLoader, MoonLoader } from "react-spinners";

export default function Loader()
{
    return(
        <>
        <div className="container">
            <div className="row " style={{height:"50vh"}}>
                <div className="col-3 my-auto mx-auto" style={{display:"flex",alignItems:"center",justifyContent:"center"}} >
                <HashLoader color="#17A589" size={"80px"} loading={true} />
                </div>
            </div>
        </div>
        </>
    )
}