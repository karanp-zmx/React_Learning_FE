import StudentsTable from "@/Tables/students";
import Header from "./Header";

function AdminDashboard(){


    return(
        <>
        <div className="pt-20 px-6 mt-10 mr-10">
        <Header></Header>
     
        
        <StudentsTable ></StudentsTable>
        </div>
        </>

        
    )



}

export default AdminDashboard;