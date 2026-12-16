import { Box, VStack, Image, Text, Flex } from '@chakra-ui/react';
import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import GoogleAuth from './GoogleAuth';

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  return <>
    <Box border={"1px solid gray"} borderRadius={4} padding={5}>
      <VStack spacing={4}>
        {/* logo.png é escuro; no fundo preto ele fica branco */}
        <Image src='/logo.png' h={24} cursor={"pointer"} alt='Insta Logo' filter={"brightness(0) invert(1)"} />


        {isLogin ? <Login /> : <Signup />}


        {/*------------------Or text -------------*/}
        <Flex alignItems={"center"} justifyContent={"center"} my={4} gap={1} w={"full"}>
          <Box flex={2} h={"1px"} bg={"gray.400"}/>
          <Text mx={1} color={"white"}>OR</Text>
          <Box flex={2} h={"1px"} bg={"gray.400"}/>
        </Flex>

        <GoogleAuth prefix={isLogin ? "Log in" : "Sign up"}/>
      </VStack>
    </Box>

    <Box border={"1px solid gray"} borderRadius={4} padding={5}>
      <Flex alignItems={"center"} justifyContent={"center"}>
        <Box mx={2} fontSize={14}>
          {isLogin ? 
          "Dont have an account?" : "Already have an account?"}
        </Box>
        <Box onClick={() => setIsLogin(!isLogin)} color={"blue.500"} cursor={"pointer"}>
						{isLogin ? "Sign up" : "Log in"}
				</Box>
      </Flex>
    </Box>

  </>;
}

