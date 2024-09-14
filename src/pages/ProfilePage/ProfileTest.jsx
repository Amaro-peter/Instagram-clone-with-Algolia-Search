import { useEffect, useState, useCallback } from "react";
import {
  VStack,
  Tooltip,
  Box,
  Flex,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  useDisclosure,
  Avatar,
  FormControl,
  Input,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import {algoliasearch} from "algoliasearch";
import { InstantSearch, SearchBox, Hits } from "react-instantsearch";
import { Link } from "react-router-dom";
import debounce from "lodash.debounce";

const ProfileTest = () => {
  // Define the Hit component to display individual search results
  const Hit = ({ hit }) => {
    return (
      <Flex justifyContent={"space-between"} alignItems={"center"} w={"full"}>
        <Flex alignItems={"center"} gap={2}>
          <Link to={`/${hit?.username}`}>
            <Avatar src={hit?.profilePicURL} size={"md"} />
          </Link>
          <VStack spacing={2} alignItems={"flex-start"}>
            <Link to={`/${hit?.username}`}>
              <Box fontSize={12} fontWeight={"bold"}>
                {hit?.fullName}
              </Box>
            </Link>
          </VStack>
        </Flex>
      </Flex>
    );
  };

  const [searchClient, setSearchClient] = useState(null);

  const { isOpen, onOpen, onClose } = useDisclosure(); // Modal state management

  useEffect(() => {
    setSearchClient(
      algoliasearch("WF37DEBW6A", "30a3d4c63547d119e7cdb63d73df1b8f")
    );
  }, []);

  return (
    <VStack gap={2} my={2} pt={14} width="full">
      {/* Button to open the search modal */}
      <Tooltip
        hasArrow
        label={"Search"}
        placement="right"
        ml={1}
        openDelay={500}
        display={{ base: "block", md: "none" }}
      >
        <Flex
          display={"flex"}
          alignItems={"center"}
          gap={4}
          _hover={{ bg: "whiteAlpha.400" }}
          borderRadius={6}
          p={2}
          w={{ base: 10, md: "full" }}
          justifyContent={{ base: "center", md: "flex-start" }}
          onClick={onOpen}
        >
          <SearchIcon color="white" />
          <Box display={{ base: "none", md: "block" }}>Search</Box>
        </Flex>
      </Tooltip>

      {/* Chakra UI Modal */}
      <Modal isOpen={isOpen} onClose={onClose} motionPreset="slideInLeft">
        <ModalOverlay />
        <ModalContent bg="black" border="1px solid gray" maxW="400px">
          <ModalHeader color="white">Search Users</ModalHeader>
          <ModalCloseButton color="white" />
          <ModalBody pb={6}>
            {searchClient && (
              <Flex mx="auto" w="full" direction="column">
                <InstantSearch searchClient={searchClient} indexName="index">
                  <FormControl>
                    <SearchBox
                      searchAsYouType={true}
                      submitIconComponent={() => <SearchIcon color="whiteAlpha.300" />}
                      resetIconComponent={() => null}
                      translations={{ placeholder: "Search users..." }}
                      classNames={{
                        root: "w-full flex flex-col items-center justify-center p-4",
                        form: "w-full", // Occupy full width
                        input:
                          "w-full h-12 bg-white text-gray-900 text-lg border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm p-3", // Increased height and font size
                        submit: "hidden",
                        reset: "hidden",
                      }}

                    />
                  </FormControl>
                  <Box mt={4} w="full" zIndex="10">
                    <Hits hitComponent={Hit} />
                  </Box>
                  
                </InstantSearch>
              </Flex>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default ProfileTest;
