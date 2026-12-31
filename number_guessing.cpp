#include <cctype>
#include <iostream>
#include <limits>
#include <sstream>
#include <string>

using namespace std;

string trim(const string& s) {
    size_t start = 0;
    while (start < s.size() && isspace(static_cast<unsigned char>(s[start]))) {
        ++start;
    }
    size_t end = s.size();
    while (end > start && isspace(static_cast<unsigned char>(s[end - 1]))) {
        --end;
    }
    return s.substr(start, end - start);
}

string lowercase(string s) {
    for (char& ch : s) {
        ch = static_cast<char>(tolower(static_cast<unsigned char>(ch)));
    }
    return s;
}

string step_word(int n) {
    return n == 1 ? "step" : "steps";
}

// Same upper-mid split as left + (right - left + 1) / 2, overflow-safe.
long long compute_mid(long long left, long long right) {
    unsigned long long diff = static_cast<unsigned long long>(right) - static_cast<unsigned long long>(left);
    unsigned long long half = (diff / 2) + (diff & 1ULL);
    return static_cast<long long>(static_cast<unsigned long long>(left) + half);
}

// Exact worst-case steps remaining for range [left, right] = ceil(log2(right - left + 1)).
int max_steps(long long left, long long right) {
    if (left >= right) {
        return 0;
    }
    unsigned long long span = static_cast<unsigned long long>(right) - static_cast<unsigned long long>(left);
    int steps = 0;
    while (span > 0) {
        span >>= 1;
        ++steps;
    }
    return steps;
}

string format_remaining_count(long long left, long long right) {
    unsigned long long diff = static_cast<unsigned long long>(right) - static_cast<unsigned long long>(left);
    if (diff == numeric_limits<unsigned long long>::max()) {
        return "2^64";
    }
    return to_string(diff + 1);
}

enum class RangeStatus { Ok, Quit, Eof };

RangeStatus read_range(long long& left, long long& right) {
    string line;
    while (true) {
        cout << "Your number lies between? (enter l r): " << flush;
        if (!getline(cin, line)) {
            return RangeStatus::Eof;
        }
        line = trim(line);
        if (lowercase(line) == "q" || lowercase(line) == "quit") {
            return RangeStatus::Quit;
        }

        istringstream iss(line);
        long long a = 0;
        long long b = 0;
        char extra = '\0';
        if ((iss >> a >> b) && !(iss >> extra)) {
            left = a;
            right = b;
            return RangeStatus::Ok;
        }
        cout << "Give me two integers separated by a space, like: 1 100\n\n";
    }
}

bool play_round(long long left, long long right) {
    if (left > right) {
        swap(left, right);
        cout << "Flipping that to [" << left << ", " << right << "].\n";
    }

    int initial_max = max_steps(left, right);
    cout << "\nLocked in [" << left << ", " << right << "] ("
         << format_remaining_count(left, right) << " possible).\n";

    if (left == right) {
        cout << "Not much of a mystery. Your number is " << left << " (0 steps).\n";
        return true;
    }

    cout << "I'll find it in at most " << initial_max << " " << step_word(initial_max) << ".\n"
         << "Tell me: '<' smaller | '>' bigger | '>=' at least | '=' exact | 'q' quit\n";

    int steps = 0;
    bool guessed_exact = false;

    while (left < right) {
        int remaining = max_steps(left, right);
        long long mid = compute_mid(left, right);

        cout << "\n[" << left << ".." << right
             << " | " << format_remaining_count(left, right) << " left"
             << " | at most " << remaining << " " << step_word(remaining) << " left]\n";
        cout << "Step " << (steps + 1) << " - is your number " << mid << "? ";
        cout << flush;

        string reply;
        if (!getline(cin, reply)) {
            cout << "\n";
            return false;
        }
        reply = lowercase(trim(reply));

        if (reply == "q" || reply == "quit") {
            cout << "Fair enough, stopping here.\n";
            return false;
        }

        if (reply == "<") {
            right = mid - 1;
            ++steps;
        } else if (reply == ">=") {
            left = mid;
            ++steps;
        } else if (reply == ">") {
            if (mid == numeric_limits<long long>::max()) {
                cout << "\nHold on, nothing fits past " << mid << ". One of those replies contradicted an earlier one.\n";
                return true;
            }
            left = mid + 1;
            ++steps;
        } else if (reply == "=") {
            left = mid;
            right = mid;
            ++steps;
            guessed_exact = true;
            break;
        } else {
            cout << "Didn't catch that. Use <, >, >=, =, or q.\n";
            continue;
        }

        if (left > right) {
            cout << "\nHold on, nothing fits anymore (lower bound " << left
                 << " passed upper bound " << right << ").\n"
                 << "One of those replies contradicted an earlier one.\n";
            return true;
        }
    }

    if (guessed_exact) {
        cout << "\nNailed it. Your number is " << left << ".\n";
    } else {
        cout << "\nGot it. Your number is " << left << ".\n";
    }

    cout << "Found in " << steps << " " << step_word(steps)
         << " (worst case was " << initial_max << ").\n";
    return true;
}

bool ask_play_again() {
    string line;
    while (true) {
        cout << "\nPlay again? (y/n): " << flush;
        if (!getline(cin, line)) {
            return false;
        }
        line = lowercase(trim(line));
        if (line == "y" || line == "yes") {
            return true;
        }
        if (line == "n" || line == "no" || line == "q" || line == "quit") {
            return false;
        }
        cout << "Enter y or n.\n";
    }
}

int main() {
    cout << "Think of an integer. Keep it to yourself.\n";
    cout << "I'll narrow it down using binary search (type q anytime to exit).\n\n";

    while (true) {
        long long left = 0;
        long long right = 0;
        RangeStatus status = read_range(left, right);
        if (status != RangeStatus::Ok) {
            cout << "Bye.\n";
            return 0;
        }

        if (!play_round(left, right)) {
            return 0;
        }

        if (!ask_play_again()) {
            cout << "Good game.\n";
            return 0;
        }
        cout << "\n";
    }
}
