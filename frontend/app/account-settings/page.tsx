import { Metadata } from "next";
import AccountSettings from "./components/AccountSettings";

export const metadata: Metadata = {
  title: "Movie Mart | Film Trade",
  description:
    "Explore film trading, movie distribution, and industry opportunities.",
};

const AccountSettingsPage = () => {
  return (
    <>
      <AccountSettings />
    </>
  );
};

export default AccountSettingsPage;
