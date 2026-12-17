
const InfoItem = ({ label, value }) => (
     <div className="min-w-0">
          <p className="text-xs font-medium text-gray-400">{label}</p>
          <p className="mt-1 break-words text-sm font-medium text-gray-700">
               {value || "Not available"}
          </p>
     </div>
);

const UserProfileInfo = ({ user }) => {
     const address = user.address;

     const formattedAddress =
          typeof address === "string"
               ? address
               : address && typeof address === "object"
                    ? [
                         address.street,
                         address.city,
                         address.state,
                         address.postalCode || address.pincode,
                         address.country,
                    ].filter(Boolean).join(", ")
                    : "";

     const dateOfBirth = user.dateOfBirth || user.dob;

     const formattedDate = dateOfBirth
          ? new Date(dateOfBirth).toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "long",
               year: "numeric",
          })
          : "Not available";

     return (
          <div>
               <h3 className="mb-5 text-sm font-semibold text-gray-800">
                    Personal Information
               </h3>

               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <InfoItem
                         label="First Name"
                         value={user.firstName}
                    />

                    <InfoItem
                         label="Last Name"
                         value={user.lastName}
                    />

                    <InfoItem
                         label="Date of Birth"
                         value={formattedDate}
                    />

                    <InfoItem
                         label="Gender"
                         value={user.gender}
                    />

                    <InfoItem
                         label="Address"
                         value={formattedAddress}
                    />

                    <InfoItem
                         label="Occupation"
                         value={user.occupation}
                    />
               </div>
          </div>
     );
};

export default UserProfileInfo;
