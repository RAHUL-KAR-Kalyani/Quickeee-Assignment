import { useState } from "react";
import { MapPin } from "lucide-react";

const initialAddress = {
    name: "",
    phone: "",
    pincode: "",
    city: "",
    state: "",
    house: "",
    street: "",
};

const AddressForm = ({ onAddressChange }) => {
    const [address, setAddress] = useState(initialAddress);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        const updatedAddress = { ...address, [name]: value, };

        setAddress(updatedAddress);

        setErrors((prev) => ({ ...prev, [name]: "" }));

        onAddressChange(updatedAddress);
    };

    const validate = () => {
        const newErrors = {};

        if (!address.name.trim()) {
            newErrors.name = "Full name is required.";
        }

        if (!/^[6-9]\d{9}$/.test(address.phone)) {
            newErrors.phone = "Enter a valid 10-digit mobile number.";
        }

        if (!/^\d{6}$/.test(address.pincode)) {
            newErrors.pincode = "Enter a valid 6-digit PIN code.";
        }

        if (!address.city.trim()) {
            newErrors.city = "City is required.";
        }

        if (!address.state.trim()) {
            newErrors.state = "State is required.";
        }

        if (!address.house.trim()) {
            newErrors.house = "House / Flat number is required.";
        }

        if (!address.street.trim()) {
            newErrors.street = "Street / Area is required.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
                    <MapPin size={21} />
                </div>

                <div>
                    <h2 className="font-bold text-gray-900">
                        Delivery Address
                    </h2>

                    <p className="text-xs text-gray-500">
                        Where should we deliver your order?
                    </p>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                {[
                    { name: "name", label: "Full Name", placeholder: "Enter your name" },
                    { name: "phone", label: "Mobile Number", placeholder: "10-digit mobile number" },
                    { name: "pincode", label: "PIN Code", placeholder: "6-digit PIN code" },
                    { name: "city", label: "City", placeholder: "Enter city" },
                    { name: "state", label: "State", placeholder: "Enter state" },
                    { name: "house", label: "House / Flat", placeholder: "House or flat number" },
                    { name: "street", label: "Street / Area", placeholder: "Street or locality" },
                ].map((field) => (
                    <div key={field.name} className={field.name === "street" ? "sm:col-span-2" : ""}>
                        <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-gray-700">
                            {field.label}
                        </label>

                        <input id={field.name} name={field.name} type="text" value={address[field.name]} onChange={handleChange} placeholder={field.placeholder}
                            className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 ${errors[field.name]
                                ? "border-red-400" : "border-gray-200"}`}
                        />

                        {errors[field.name] && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors[field.name]}
                            </p>
                        )}
                    </div>
                ))}

            </div>

            <button type="button" onClick={validate} className="mt-5 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                Validate Address
            </button>

        </div>
    );
};

export default AddressForm;
