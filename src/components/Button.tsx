import { View, Text } from 'react-native'
import React from 'react'
import type { JSX, PropsWithChildren } from 'react';

type ButtonProps = PropsWithChildren<{
    name: string;
    flag: string;
}>;

export default function Button(props: ButtonProps): JSX.Element {
    return (
        <View className="flex-column items-center w-28 gap-0 bg-slate-200 dark:bg-slate-700 px-4 py-2 rounded-lg">
            <Text className="text-3xl">{props.flag}</Text>
            <Text className="text-md font-medium text-slate-900 dark:text-slate-100">{props.name}</Text>
        </View>
    )
}