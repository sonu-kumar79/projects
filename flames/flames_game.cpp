#include<bits/stdc++.h>
using namespace std;

// Function to calculate the number of non-common letters in the two names
int getnum(string s1, string s2){
    vector<int> v1(26, 0); // Frequency array for first name
    vector<int> v2(26, 0); // Frequency array for second name

    // Count the frequency of letters in the first name
    for(int i = 0; i < s1.size(); i++){
        v1[s1[i] - 'a']++;
    }

    // Count the frequency of letters in the second name
    for(int i = 0; i < s2.size(); i++){
        v2[s2[i] - 'a']++;
    }

    // Remove common letters from both names
    for(int i = 0; i < 26; i++){
        if(v1[i] > 0 && v2[i] > 0){
            v1[i]--;
            v2[i]--;
            i--; // Retry current index after removal
        }
    }

    // Sum up the remaining letters
    int sum = 0;
    for(int i = 0; i < 26; i++){
        sum += v1[i];
        sum += v2[i];
    }

    return sum;
}

// function for cutting flamels and showing result
void get_result(string s1, string s2){
    // Prompt the user to enter the two names
    cout << "Enter boy's first name: ";
    cin >> s1;
    cout << "Enter girl's first name: ";
    cin >> s2;

    // Calculate the remaining number of letters
    int num = getnum(s1, s2);

    // Initialize the FLAMES string
    string flames = "flames";

    num = num - 1; // Adjust the number for 0-based indexing
    int rem = num % flames.size(); // Calculate remainder

    // Remove letters from "flames" based on the count
    flames.erase(flames.begin() + rem);

    int i = rem;
    int count = 4; // Number of removals

    while(count){
        if(i >= flames.size()){
            i = 0; // Reset index if it exceeds the size
        }
        rem = num % flames.size(); // Calculate remainder
        i = i + rem;

        if(i >= flames.size()){
            i = i % flames.size(); // Wrap index around if necessary
        }
        flames.erase(flames.begin() + i); // Remove selected letter
        count--;
    }

    // Define the relationship categories based on FLAMES
    vector<string> outcomes = {"Friends", "Lovers", "Affectionate", "Marriage", "Enemies", "Sibling"};

    // Match the resulting letter to its corresponding category
    cout << "Result: ";
    for(int i = 0; i < outcomes.size(); i++){
        if(tolower(outcomes[i][0]) == flames[0]){
            cout << outcomes[i] << endl;
            break;
        }
    }
}

int main(){
    string s1, s2;
    char choice;
    do {
        get_result(s1,s2);

        cout << "Do you want to play again? (y/n): ";
        cin >> choice;

    } while(choice == 'y' || choice == 'Y'); // Repeat if the user chooses "y"

    cout << "Thanks for playing!" << endl;
    return 0;
}