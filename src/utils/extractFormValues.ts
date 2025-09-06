import type { FormInputKeys, FormInputs, User } from "../types";

export const extractFormValues = (u: User): [FormInputKeys, string][] => {
  const formInputs: FormInputs = {
    name: u.name,
    company: u.company,
    email: u.email,
    phone: u.phone,
    address: u.address,
  };

  //@ts-expect-error : the keys returned are known
  return Object.entries(formInputs);
};
