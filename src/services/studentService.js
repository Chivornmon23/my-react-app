import { db } from "./firebaseConfig.js";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy
} from "firebase/firestore";

const studentCollection = collection(db, "students");
export async function addStudent(student) {
  await addDoc(studentCollection, student);
}

export async function getStudents() {
  const q = query(studentCollection, orderBy("studentId"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}
export async function updateStudent(id, student) {
  const studentDoc = doc(db, "students", id);

  await updateDoc(studentDoc, student);
}
export async function deleteStudent(id) {
  const studentDoc = doc(db, "students", id);

  await deleteDoc(studentDoc);
}