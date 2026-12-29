import { useEffect, useState } from "react";
import { HiOutlineUserCircle } from "react-icons/hi";
import { IoMdTrash } from "react-icons/io";
import { RiEditCircleLine } from "react-icons/ri";
import {
  collection,
  getDocs,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../config/firebase";
import Modal from "./Modal";
import { FiSearch } from "react-icons/fi";
import { AiFillPlusCircle } from "react-icons/ai";
import AddAndUpdateContact from "./AddAndUpdateContact";
import useDisclouse from "./hooks/useDisclouse";
import { ToastContainer, toast } from "react-toastify";
import NotFoundContact from "./NotFoundContact";

const ContactCard = () => {
  const [contacts, setContacts] = useState([]);
  const { isOpen, onOpen, onClose } = useDisclouse();
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const deleteContact = async (id) => {
    try {
      await deleteDoc(doc(db, "contacts", id));
      toast.success("Contact Deleted successfully !");
      console.log("Deleted");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const contactRef = collection(db, "contacts");

    // Real-time listener updates UI automatically on add/edit/delete
    const unsubscribe = onSnapshot(contactRef, (snapshot) => {
      const contactList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setContacts(contactList);
    });

    return () => unsubscribe();
  }, []);

  const filteredContacts = contacts.filter((contact) =>
    contact.name?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // const filterContacts = (e) => {
  //   const value = e.target.value;
  //   const contactRef = collection(db, "contacts");

  //   onSnapshot(contactRef, (snapshot) => {
  //     const contactLists = snapshot.docs.map((doc) => {
  //       return {
  //         id: doc.id,
  //         ...doc.data(),
  //       };
  //     });
  //     const filteredContacts = contactLists.filter((contact) =>
  //       contact.name.toLowerCase().includes(value.toLowerCase()),
  //     );

  //     setContacts(filteredContacts);
  //   });
  // };

  const handleAdd = () => {
    setSelectedContact(null);
    onOpen();
  };

  const handleEdit = (contact) => {
    setSelectedContact(contact);
    onOpen(); // Added parentheses here
  };

  return (
    <>
      <div className="flex flex-col gap-2   ">
        <div className="flex gap-2 m-2 ">
          <div className="relative flex grow items-center border-2">
            <FiSearch className="absolute ml-1 text-3xl text-white" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
              className=" h-10 grow rounded-md border border-white bg-transparent pl-9 text-white"
            />
          </div>

          <AiFillPlusCircle
            onClick={handleAdd}
            className="cursor-pointer text-5xl text-white"
          />
        </div>
        {filteredContacts.length < 1 ? (
          <NotFoundContact />
        ) : (
          filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between mx-1 rounded-lg bg-yellow-500 p-1"
            >
              <div className="flex items-center gap-1">
                <HiOutlineUserCircle className="text-4xl text-orange" />
                <div className="text-white">
                  <h2 className="font-medium">{contact.name}</h2>
                  <p className="text-sm">{contact.email}</p>
                </div>
              </div>

              <div className="flex text-3xl">
                <RiEditCircleLine
                  onClick={() => handleEdit(contact)}
                  className="cursor-pointer"
                />
                <IoMdTrash
                  onClick={() => deleteContact(contact.id)}
                  className="cursor-pointer text-orange"
                />
              </div>
            </div>
          ))
        )}
      </div>
      <AddAndUpdateContact
        contact={selectedContact}
        isUpdate={Boolean(selectedContact)}
        onClose={onClose}
        isOpen={isOpen}
      />
      <ToastContainer position="bottom-center" />
    </>
  );
};

export default ContactCard;
