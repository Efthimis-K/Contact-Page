// import { use } from "react";
// import styles from "./contacts-list.module.css";
// import Menu from "./menu";
// import { MenuLink } from "./menu-link";
// // import Menu from "@/components/menu";
// // import { MenuLink } from "@/components/menu-link";



// export function ContactsList({ contacts }) {

//     const data = use(contacts);



//     return (
//         <Menu className={styles.Menu}>
//             {/* {CONTACTS_MOCK.map((contact) => ( */}
//             {/* {contacts.map((contact) => ( */}
//             {data.map((contact) => (
//                 <MenuLink key={contact.id} href={`/contacts/${contact.id}`}>
//                     {/* {contact.firstName} */}
//                     <div className={styles.Card}>
//                         <img src={contact.avatarUrl} alt="" />
//                         {contact.firstName} {contact.lastName}
//                     </div>
//                 </MenuLink>

//             ))}
//         </Menu>
//     )
// }


import { use } from "react";
// import { Menu } from "./menu";
import { MenuLink } from "./menu-link";
import styles from "./contacts-list.module.css";
import Menu from "./menu";

export function ContactsList({ contacts }) {
    const data = use(contacts);

    return (
        <Menu className={styles.Menu}>
            {data.map((contact) => (
                <MenuLink key={contact.id} href={`/contacts/${contact.id}`}>
                    <div className={styles.Card}>
                        <img src={contact.avatarUrl} />
                        {contact.firstName} {contact.lastName}
                    </div>
                </MenuLink>
            ))}
        </Menu>
    );
}

export function ContactsListSkeleton({ count }) {
    return (
        <div className={styles.SkeletonList}>
            {[...Array(count)].map((_, index) => (
                <div key={index} className={styles.SkeletonItem}>
                    <div className={styles.Card}>
                        <div className={styles.SkeletonImage} />
                        <div className={styles.SkeletonFullName} />
                    </div>
                </div>
            ))}
        </div>
    );
}