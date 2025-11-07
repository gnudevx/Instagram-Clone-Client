import { useState } from "react";

export const useShareModalViewModel = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const users = [
    { name: "Nguyễn Hoàng Nam", avatar: "https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg" },
    { name: "Hào Nguyễn", avatar: "https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg" },
  ];

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleShareOptionClick = (option) => {
    console.log(`Shared via ${option}`);
    // TODO: Add actual share logic
  };

  return {
    searchQuery,
    users,
    handleSearchChange,
    handleShareOptionClick,
  };
};
