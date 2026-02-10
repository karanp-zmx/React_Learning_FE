import { useAppSelector } from "@/redux/hooks";
import Header from "./Header";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function UserDashboard(){


    const { list: students, loading, error } = useAppSelector(
    (state) => state.students
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

//   return (
//     <div>
//       Total Students: {students.length}
//     </div>
//   );


    return(
        <>
        <div className="pt-20 px-6 mt-10 mr-10">
          <Header></Header>
        <h1>User dashboard</h1>
        <h2>{students.length}</h2>
<Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Roll No</TableHead>
           
          </TableRow>
        </TableHeader>

        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell>{student.id}</TableCell>
              <TableCell>
                {student.firstName} {student.lastName}
              </TableCell>
              <TableCell>{student.rollNumber}</TableCell>
              
            </TableRow>
          ))}
        </TableBody>
      </Table>




        </div>
        </>  
    )



}

export default UserDashboard;