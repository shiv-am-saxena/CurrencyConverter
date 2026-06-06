import { View, Text, StatusBar, TextInput, FlatList, Pressable } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useColorScheme } from 'nativewind';
import { currencyByRupee } from '../constant.ts';
import Button from '../components/Button';
import { Currency } from '../index';
import { Snackbar } from 'react-native-snackbar';

export default function Home() {
    const { colorScheme } = useColorScheme();
    const [inputValue, setInputValue] = React.useState<string>('');
    const [resultValue, setResultValue] = React.useState<string>('');
    const [targetCurrency, setTargetCurrency] = React.useState<string>('');

    const buttonPressed = (targetValue: Currency) => {
        if (!inputValue) {
            return Snackbar.show({
                text: 'Please enter a value to convert',
                duration: Snackbar.LENGTH_SHORT,
                backgroundColor: 'red',
                textColor: 'white',
            });

        }
        const inputAmt = parseFloat(inputValue);
        if (!isNaN(inputAmt)) {
            const convertedValue = inputAmt * targetValue.value;
            const formattedValue = `${targetValue.symbol} ${convertedValue.toFixed(2)}`;
            setResultValue(formattedValue);
            setTargetCurrency(targetValue.name);
        }
        else {
            return Snackbar.show({
                text: 'Not a valid number to convert',
                duration: Snackbar.LENGTH_SHORT,
                backgroundColor: 'red',
                textColor: 'white',
            });
        }
    };

    return (
        <View className="bg-slate-300 dark:bg-slate-800 h-full w-full">
            <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colorScheme === 'dark' ? '#1e293b' : '#cbd5e1'} />
            <SafeAreaView className="flex-1 items-center justify-center">
                <View className="bg-white dark:bg-slate-700 rounded-lg p-6 w-11/12">
                    <Text className="text-2xl font-bold mb-4 text-center text-gray-800 dark:text-gray-200">Currency Converter</Text>
                    <View className="flex-row items-center mb-4">
                        <Text className="text-lg mr-2 text-gray-700 dark:text-gray-300">Amount in INR:</Text>
                        <View className="flex-1">
                            <TextInput
                                maxLength={15}
                                clearButtonMode="always"
                                value={inputValue}
                                onChangeText={setInputValue}
                                placeholder="Enter amount in INR"
                                keyboardType="numeric"
                                className="border border-gray-300 rounded px-3 py-2 bg-white dark:bg-slate-600 text-gray-800 dark:text-gray-200"
                            />
                        </View>
                    </View>
                    <View className="flex-row flex-wrap justify-center gap-3 mb-4">
                        <FlatList
                            numColumns={3}
                            data={currencyByRupee}
                            keyExtractor={(item) => item.name}
                            renderItem={({ item }) => (
                                <Pressable key={item.name} onPress={() => buttonPressed(item)} className={`border mx-auto my-3 border-gray-300 space-x-3 space-y-3 rounded-lg bg-white dark:bg-slate-600 ${targetCurrency === item.name ? 'border-blue-500' : ''}`}>
                                    <Button {...item} />
                                </Pressable>
                            )}
                        />
                    </View>
                    {resultValue ? (
                        <Text className="text-xl font-semibold text-center text-gray-800 dark:text-gray-200">
                            {`Converted Amount: ${resultValue} (${targetCurrency})`}
                        </Text>
                    ) : null}
                </View>
            </SafeAreaView>
        </View>
    )
}