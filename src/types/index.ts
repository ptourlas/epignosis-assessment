export type User = {
  id: string;
  photo: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
};

export type FormInputs = Partial<Omit<User, "id" | "photo">>;
export type FormInputKeys = keyof FormInputs;
