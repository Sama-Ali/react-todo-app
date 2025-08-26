// import ModeEditIcon from "@mui/icons-material/ModeEdit";
// import { useState } from "react";

// export default function SimplePortal() {
//   const [show, setShow] = useState(false);

//   const handleClick = () => {
//     setShow(!show);
//   };

//   return (
//     <>
//       <ModeEditIcon
//         className="taskIcon ModeEditIcon"
//         onClick={() => handleClick()}
//       />
//       <div>
//         {show ? (
//           <div>
//             <span>
//               <input
//                 type="text"
//                 className="newTaskInput"
//                 placeholder="تعديل المهمة"
//               />
//               <br />
//               <button
//                 className="orangeOutlinedButton"
//                 onClick={() => handleClick()}
//               >
//                 إلغاء
//               </button>
//               <button className="orangeOutlinedButton">تعديل</button>
//             </span>
//           </div>
//         ) : null}
//       </div>
//     </>
//   );
// }
